# 直流电路

## 写在前面

5.5学分的《电路与模拟电子技术》是一门挑战极大的课程，无论对教师还是学生来说。其中大量的知识需要很多时间消化，而且重点不清晰，导致读书和看PPT都有比较大的困难。哪怕我每节课都做笔记、完成作业，我学这门课学到后面是稳定落后教学一个星期的进度，可以说非常痛苦。所以希望后来的同学可以经过我整理的笔记，更加清晰地了解这门课的重难点，不必卡在某些问题上百思不得其解。

这门课大致可以分成两个部分，电路和模电。这门课的期中考就是电路部分的期末考，这门课的期末考是模电部分的期末考。电路部分分成直流电路、正弦交流电路和过渡过程；模电部分我分为非线性器件、放大电路、信号发生电路和功率变换电路三个部分。

本笔记基于《集成电子技术基础教程 上册 第四版》以及孙盾老师2025秋冬学期《电路与模拟电子技术》课程整理而来，既可以用于预习，也可以用于复习。包含我学习过程中产生的困惑和解答，希望能帮到学习这门课程的学生。

二次整理过后如果打算分发（如发布在CC98等），请先告知[CC98@skyeye2024](https://www.cc98.org/user/id/761094)，谢谢。该笔记目前只发布在个人网站，严禁未经允许用于任何盈利用途。

## 电路及其模型化

### 实际电路与电路模型

用理想元件的组合表示实际电路元件

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161404326.png){: loading=lazy width=1019 height=458 }

集总参数电路模型的使用条件：电路线度l<λ/30=$\nu$/30f，$\nu$是光速。因此频率越高，能用集总参数电路模型的电路尺寸就越小。本质上是因为传输的时候有延时，当频率太高的时候，时差造成的相位差会大大增加到不可忽略的地步，于是就不能用集总参数模型粗略认为传输的时候电压是相同的了。除此以外还有系统磁链守恒，电荷守恒的要求。

$U_1$, $U_2$是长为l的导线两端的电压

$$
\begin{align}
U_1(t)&=U_m\sin\omega t\\
U_2(t)&=U_1(t-\frac l \nu)=U_m\sin 2\pi f\cdot(t-\frac l \nu),\ 相位差为\frac {2\pi fl} \nu
\end{align}
$$

## 电路元件和电路基本定律

### 常用物理量

某点的电位φ定义为把单位正电荷从该点移动到参考点（电位为0的点）电场力做的功。电位是代数量，正表示比参考点电位高，负表示比参考点低

两点间的电压$U_{AB}=\varphi_A-\varphi_B$

电压的方向从高电位指向低电位，电压是代数量有正有负。

电压的参考方向是任意假定的电压正方向，求出电压为负表示实际方向与参考方向相反

电动势是单位正电荷从电源负极移到正极过程中非电场力做的功，电动势的大小等于电路的开路电压。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161431546.png){: loading=lazy width=310 height=332 }

电动势不是代数量，方向从低电位指向高电位，从负极板指向正极板

电流的正方向定义为正电荷运动的方向，大小为dq/dt，电流也有参考方向，电流为负表示实际方向与参考方向相反

分析前选定参考方向并保持不变，做题的时候要在电路图上标注好电压电流的参考方向。

功率是代数量，在直流中用U×I计算。

关联参考方向是U和I的方向相同，反之则为非关联参考方向。

用关联参考方向的时候，功率为正的时候表示消耗功率，负的时候表示产生功率，比如说电源两端就是乘起来是负的，产生功率

用非关联参考方向的时候，P>0表示产生功率，P<0表示吸收功率

之所以要搞出关联和非关联，是因为对于电阻来说关联参考方向是符合实际的，而对于电压源电流源来说，非关联参考方向是符合实际的，所以非关联参考方向是有其现实意义的，并不是没事找事。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161445051.png){: loading=lazy width=937 height=313 }

用箭头来表示电流的参考方向，用正负号来表示电压的参考方向

### 电路元件及其特性

电阻是用来体现耗能的

电阻R的单位是欧姆Ω，电阻的倒数是电导G，电导单位是西门子S

用伏安特性曲线描述电阻，可以根据是否时变，是否线性分为四类。时变是针对伏安特性曲线是否随时间变化来说的。如果U/I是定值，也就是伏安特性曲线是直线，则为线性时不变电阻，如果U/I变化那就是非线性时不变电阻。

对于非时变线性电阻，如果是关联参考方向就U=RI，非关联就是U=-RI，不过平时都是用关联参考方向就是了

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161451022.png){: loading=lazy width=853 height=671 }

这几个例子非常关键，用来解释使用KVL的时候应该如何快速写出。首先整体是有一个大的方向的，也就是表的横跨两端的那个U。那个U的方向一旦确定，那么一个虚拟的电流就确定了，就是从那个U的+开始，到-结束。然后你就顺着这个流向看下去，遇到电阻的时候，看电阻的电流的参考方向是否与这个虚拟的电流一致，如果一致那就写成IR，不用加负号，如果不一致，那就加负号。而对于电压源，需要看是否沿着这个电流发生压降，如果是压降，也就是从+到-，那么就是＋Us，如果是从-到+是升压，那就要取负号。压降为正，升压为负。

然后在习题里面遇到了一道题当时困扰我

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509201325157.png){: loading=lazy width=323 height=245 }

题目是要求UL，在分析这个电路的时候要给右边那个矩形绕一圈写KVL，然后我就遇到了问题。我首先是假设电流参考方向是逆时针的，因为那个受控源的流向是这样的，而由于R，RB，受控源在同一支路，所以它们的电流是一样的。那么开始写，ΣUs=ΣIR，μUgk=IRB...，然后写到RL那里我就傻眼了，因为我发现如果按照逆时针方向的电流的话，那么它是非参考方向，那就不能用我理解的方式去直接写出来了，需要考虑正负号了。但是后来我发现，其实不管它的UL选的是什么方向，我只要确定了参考电流方向都能直接写出。原理是这样的，首先RL的电流参考方向是从下往上的，和电压参考方向并不关联。在写KVL的时候，实际写出来的是电压，此处是升压，所以应该是-UL，但是由于这里是非关联参考方向，所以UL应当是-IRL，所以最后展开之后，仍然是μUgk=IRB+IRL，如果UL选的方向是反过来的，那就不用负负得正地这么绕一圈了，所以其实写KVL的时候不用管电阻的电压参考方向是怎么选的，只用看参考电流方向就可以了。

非线性电阻比如说有二极管，正向导通，反向截止。理想二极管是忽略二极管的压降，认为导通就相当于短接导线，截止就是开路导线

分析理想二极管的时候，首先假设二极管两侧断路，然后用拓展的KVL求出其两端的电压是多少，如果正向电压多于0.7V，那么就认为是正向导通的，就可以把它当成导线了。如果正向电压少于0.7V，或者为负，那么就是开路了

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161543868.png){: loading=lazy width=1005 height=608 }

电感是用来体现磁场储能的

电感的单位是亨利H，常用的是mH等更小的

电感也可以按照是否线性，是否时变分为四类

对于非时变线性电感的电压$u=\frac {d\varPsi}{dt}=L\frac {di}{dt}$，因为L是不变的（韦安特性曲线的斜率），所以可以从求导中提出来

在直流中由于di/dt=0，所以等同于短接导线，因此它是动态元件

电感不是电阻那样的即时元件而是记忆元件

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509201359073.png){: loading=lazy width=808 height=493 }

电感有通直流阻高频的作用，有感抗

电容C和电感L是对偶的，电容是体现电场储能的

对于线性非时变电容，即库伏特性曲线的斜率恒定

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161509536.png){: loading=lazy width=974 height=665 }

容抗和频率是成反比的

以上的都是对于关联参考方向来说的，如果是非关联就要加负号了

理想电压源是电压大小固定不随外界负载变化，电压是固定的，电流由外界决定，没有内阻

理想电压源不能被短路

用电阻和理想电压源的串联表示实际电压源

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161521821.png){: loading=lazy width=816 height=295 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161524174.png){: loading=lazy width=1014 height=268 }

电压源电压为0时视为短接导线，内阻为0的时候是理想电压源

理想电流源是电流大小固定的，电压由负载决定

理想电流源不能开路

对于电压源要选电流的参考方向，对于电流源要选电压的参考方向

用电阻和理想电流源的并联表示实际电流源

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161523746.png){: loading=lazy width=658 height=308 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161523259.png){: loading=lazy width=964 height=282 }

电流源电流为0时视为开路，内阻无穷大时是理想电流源

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161527964.png){: loading=lazy width=1050 height=684 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161531805.png){: loading=lazy width=1053 height=623 }

简单介绍运算放大器

运算放大器的特点是，当正极输入电压大于负极的时候，输出电压就会是电源正极输入的电压，如果负极大于正极，输出电压就会是电源负极输入的电压。

运算放大器有深度负反馈的特点，就是当Up和Uout直接相连的时候，Un=Uout，那么如果此时Up>Un，就会迫使Uout往5V那里走，进而带动Un升高，当升高到Un>Up时，又会使得Uout往0V偏，带动Un降低，最终会维持在Un差不多等于Up的一个状态，也就是图上那一小段斜线。这个过程是很快的，就是连好了电路之后就直接Un=Up了。

不过我还是不明白为什么Up和Uout中间有别的东西的时候，也就是Up和Uout已经不一样了，还能保证Up=Un，不过现在就先暂时用着

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510031420502.png){: loading=lazy width=1616 height=630 }

对于运算放大器分析的时候用“虚短虚断”的方法。运算放大器有两个输入一个输出。虚断的意思是，由于运算放大器两个输入端的阻抗被设计成了无穷大，因此实际上输入的那两条路可以当作没有电流，也就是断路。而虚断的意思是，当输出端和负的那个输入相连的时候，两个输入端的电位是相同的，这是因为运算放大器有“深度负反馈”，可以即时把负的那个输入和输出的电压关联起来相等。

可以参考这个视频

https://www.bilibili.com/video/BV1VeQdYUELe

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161545336.png){: loading=lazy width=1106 height=560 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509161545953.png){: loading=lazy width=1088 height=719 }

### 基尔霍夫定律

支路：若干个二端元件串联成的不分支的电路。

节点：三条及以上支路的连接点

回路：若干条支路组成的闭合路径

网孔：内部没有支路的回路

KCL：任意节点上电流的代数和为0，流出的取正号，流进的取负号。

KCL本质上是电流连续性原理，节点不能储存电荷

KCL可以拓展为电路中任意封闭面上电流代数和为0，把这个封闭面内的节点的KCL相加就得到了

KVL：任意闭合回路中各支路电压的代数和为0。

分析的时候，对于电阻通常就用关联参考方向，就只用标电流不用标电压了

绕行的时候，压降为正号，对电阻来说电流参考方向和绕行方向同向为正，对于电源来说，从正到负的方向和绕行方向相同即为正号。

写KVL的时候可以把电压源单独放一边，但是此时因为移项了，所以电压源的符号就和之前不一样了，此时应当理解为压降=压升

KVL可以拓展为，任意两点间的电压等于两点间任一路径经过的各元件电压的代数和，哪条路方便就用哪条路，得出的结果一样。

短接支路的电压是0，电阻是0，因此无法用KVL来求短接支路的电压，只能用KCL

电压源所在支路上的电流和短接支路电流一样，都要用KCL求出

电流源两端的电压也一定要用KVL求出

在两个封闭面之间只连一根导线，这条导线上一定电流为0，因为对于其中任意一个封闭面来分析，它只有一个流出或者流入，那么用KCL只能得到是0

受控电路先求控制量，然后求受控量。受控源的大小确定后列KCL，KVL时和独立源一样

对于电压源，电流源通常用非关联参考方向

不同元件可以选不同的参考方向类型，因此各有各的U和I，但是应当遵守同一支路上的参考方向是同向的，比如串联两个电阻，那I的参考方向就应当都朝向一边，没必要搞得还要加正负号。

非线性器件先判断工作状态

KVL完整应该写为

$$
\sum U_{其他}+\sum U_R=\sum U_S
$$

在做练习的时候遇到的最大的问题就是不知道应该挑哪条回路或节点列方程。理论上来说把n-1个节点和b-n+1个回路全部列一次就能全部解出来，但是事实上如果只要求题目要求的物理量，只需要一小部分就可以了，于是就会在寻找应该列哪条更好上面遇到困难。

我发现可以通过几个原则来确定应该怎么列更好。我觉得首先列一个式子就能直接解出的是很好的，这需要KCL或KVL里只有一个未知量。然后呢因为你要求题目要求的物理量，所以包含那些物理量的KCL或KVL肯定是要有的。然后呢我还发现电阻所在支路上的电流是好求的，因为你只要找到一个回路里面除了那个电阻之外其他全都是电压源，那么列KVL求出它的电压就能用欧姆定律直接求出它的电流。因此列KVL的时候尽量找有电压源的支路，列KCL的时候尽量找有电流源的支路

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191632368.png){: loading=lazy width=507 height=384 }

例如这样挑选回路就可以直接求出上面两个电阻所在支路的电流。

## 线性电阻电路分析方法和定理

### 等效变换法

#### 无源一端口网络的等效变换

无源的意思是不含独立源，可以含受控源

一端口网络是指一个封装起来的电路伸出来两个端钮，一端口=二端钮

等效变换的条件：两个内部结构不同的一端口网络，如果他们端口上的电压电流之间的伏安特性完全相同，则称二者等效。（外特性的等效）

自然等位点是指，两个点之间无论是短接还是断路还是接任意电阻时这两点的电位都相同，则称这两点为自然等位点。

如果在一个电路里面无论怎么改变某一块，其两端的电压不变，就说明这一块两端是自然等位点，或者是其他部分可以等效为理想电压源（可以戴维宁等效，不能诺顿等效）

![320faa7bbb828aac7ff6faa06dc23ce.jpg](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202511141101423.jpg){: loading=lazy width=872 height=502 }

这题R以外可以等效为理想电压源（理论上），如果只是解题，你把I设出来，把U列出来，然后呢为了让U为一个定值就让I的系数为0就行，这样可以解出R3。

电阻的串并联等效成一个电阻就是等效变换的体现。

分析复杂的电阻连接的时候，可以标号，用导线直接连起来的两个点是同一个点，然后就可以改画电路结构，其实就是初中竞赛讲过的东西。

电桥就是呈一个工字的，中间那一竖就是桥，然后另外四条叫做桥臂

若桥和桥臂形成的两个交点是自然等位点，则对臂电阻相乘相等，这个电桥称为平衡电桥。这种情况下桥就可以当成短路也可以当成断路，这两个分析出来结果是一样的，可以在电路分析中简化

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509202222418.png){: loading=lazy width=1022 height=712 }

另外还可以把等电势的点当成同一个点，从而重新画电路使得更容易分析。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191107236.png){: loading=lazy width=1091 height=744 }

下面这个题没有改变电路的结构，而是画成了更加好看的方式，找到了里面的电桥结构（两个点之间连一个电阻，然后伸出去四个桥臂）。其实要画这个不是那么直观的，你如果把CD和AB一样竖着放，那么你画出来的还是交错地看不明白，把CD横着放才能看的明白是一个电桥的结构。我觉得首先要明确电桥是一个五个电阻的结构，下面这个题变出来的不是一般的电桥，因为一般的电桥是工字的，但是这里它两边粘起来了，当然也可以分开地画成矩形。更为直接的是找到两个点，分别连了三个电阻，而且其中一个电阻就在他们两个的连线中间，这样就可以确定电桥结构了。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191107253.png){: loading=lazy width=1147 height=720 }

下面就是用的更加极致了，其实就是把等电势点当作连起来的点，就可以看成同一个点了

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191119082.png){: loading=lazy width=1131 height=572 }

![4066780148e97edde29d8216bea71b3.jpg](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509202233783.jpg){: loading=lazy width=1681 height=524 }

翻出以前的笔记

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509202237706.png){: loading=lazy width=1121 height=758 }

Y-Δ变换

用GU=I和KCL可以分别得到Y电路和Δ电路中用φ和G来表示I的方程。为了让二者等效，让系数（G的那个项）相同，进而导出R的关系。最后的那个等式描述了端口特性相同的Y和Δ电路的R之间满足的关系。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191130021.png){: loading=lazy width=971 height=707 }

记住等效的时候三角形的电阻更大

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191130351.png){: loading=lazy width=986 height=716 }

Y-Δ变换通常用来解决不平衡电桥，改变它的形状从而让电路更简单

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191133820.png){: loading=lazy width=1124 height=727 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509202300802.png){: loading=lazy width=1117 height=291 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509202300110.png){: loading=lazy width=1028 height=337 }

第二个这个变换妙，因为三个电阻都是一样的所以结果就很容易写出来

Δ的本质是三个点两两之间连了一个电阻，而Y的本质是三个点和中间一个点连

另外还要准备一种“无穷进一”类型的题目，就是要你分析一个无穷下去的电阻拼起来的总体的电阻。这个时候要找出其中的重复单元，然后分析这个单元和剩下的无穷的是怎么连接的，然后设无穷的电阻为一个未知数，然后呢根据x和这个单元连起来的电阻等于x，然后解出来x

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509202303362.png){: loading=lazy width=660 height=148 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231339698.png){: loading=lazy width=294 height=279 }

对于含有受控源的无源一端口，需要用加流求压或加压求流法（在端口上加一个电流源求电压，或加一个电压源求电流），这里右边支路的R可以直接等效没有，然后用KCL得到2Ω上的电流是4I，那么它两端的电压是8I，那么U/I=8就得到等效电阻是8Ω。如果是2Ω右边那个支路当作一端口网络来分析，那么求电压还是要靠2Ω两端的电压是8I，但是注意这里I就变成了-3I，注意方向，那么求出来的等效电阻是-8/3Ω。而与这个2Ω并联后，算出来的阻值仍然是8Ω，这说明含有受控源的等效电阻可能是负值，而且同样符合并联的规律。

#### 有源一端口网络的等效变换

就是有独立源的。典型的有电压源串联变成一个电压源，电流源并联变成一个电流源。电压源相等的话并联变成一个电压源，但是和之前的电压源不一样，电流的大小不一样

电压源和电阻并联，仍然是一个电压源，但是电压源上的电流不一样，这是因为等效只看外电路的特性

电流源和电阻串联还是可以当成一个电流源

电流源和电压源串联就等效于电流源，电流源和电压源并联就等效于电压源。谁和电流源串就等效于电流源，谁和电压源并联就等效于电压源

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191150593.png){: loading=lazy width=1040 height=678 }

要关注方向，电流流出的方向相同，然后满足那些关系才能等效。

注意实际电压源电流源的等效完之后还是有电阻的，不要以为就只剩下理想电压源或电流源了

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191153131.png){: loading=lazy width=801 height=636 }

短路和开路的特性也是一样的

理想电流源和理想电压源无法相互转换

此变换也适用于受控源，但是要注意哪里是变化的哪里是不变的，但是受控源的特性是控制量定了才能定，受控源变换的时候不能把控制量给变没有了。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191158783.png){: loading=lazy width=1093 height=683 }

从上面这题可以看出受控源的那个系数是有讲究的不能乱取，否则电路会出问题

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509221957583.png){: loading=lazy width=910 height=687 }

这样只有两个节点的图用后面学的节点电压法很快

多电源的时候注意可以变换

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191159767.png){: loading=lazy width=1096 height=733 }

注意变换后的电路里就没有I_1了，只有外电路的结果是正确的，如果要得到I_1，需要回到变换前的电路，用已经求出的I_2来求出I_1

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191204381.png){: loading=lazy width=1140 height=793 }

注意遇到那种没有画全的，在某些点标了电压，但是电路没有串好的，需要补画好电压源才能继续分析

另外如果两部分电路都是接地的，那么实际上他们接地的地方相当于是连起来的。

### 电路分析法

#### 拓扑术语

拓扑图是只保留电路图的节点和支路，把元件都去掉的样子

连通图是任意两个节点至少存在一条连通的路径。

不可分图是对于任意两个节点，至少存在一条回路。

平面图是指讲一个图铺在平面上的时候，能至少找到一种方式使得没有那种电线交叉（跨过去）但不是节点的点。

子图是某个图的所有支路和节点均为原图的支路和节点，只有一个节点的图也算是原图的子图。

回路满足：①连通图的子图②连通③每个节点关联支路数恰好为2

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191215707.png){: loading=lazy width=900 height=376 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509191216886.png){: loading=lazy width=1072 height=750 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231353389.png){: loading=lazy width=1262 height=573 }

网孔和基本回路有交集，但是也有不相等的部分

网孔数和基本回路数相同，但是推导方式不一样，要用到那个欧拉定理，顶点数-棱边数+面数=2。网孔数是面数-1，而面数=棱数-顶点数+2，所以网孔数就是棱数-顶点数+1，棱看成支路，顶点看成节点，就是b-n+1

独立回路有两种，一种是网孔，一种是单连支回路

单连支回路对应KVL

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231353959.png){: loading=lazy width=1170 height=159 }

做一个封闭面，如果把这个面交到的所有支路都移走，剩下两个子图，这两个子图仍然连通，那么这个面交到的那些支路就叫一个割集。只有一个点的也叫连通的子图

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231354262.png){: loading=lazy width=1200 height=449 }

基本割集数=树枝数=n-1

单树支割集对应KCL

#### 支路电流法

先给节点标记，然后任取n-1个节点列KCL，然后对所有网孔列KVL

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231409458.png){: loading=lazy width=1139 height=767 }

如果有电流源，电流源所在回路的KVL可以不列

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231419188.png){: loading=lazy width=1137 height=698 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231419763.png){: loading=lazy width=1139 height=717 }

除非题目就是要你求电流源的电压，否则不需要经过电流源列KVL

如果电路里有短路的支路，就把它两端的节点看成同一个节点，这样整体电路的节点就可以认为减少了，相应的KCL也可以少列。除非你要求短路支路的电流

然后选KVL的回路的时候，尽量把电流源所在支路放在连支上面

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231429399.png){: loading=lazy width=1088 height=601 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231429530.png){: loading=lazy width=1090 height=676 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231430524.png){: loading=lazy width=1131 height=652 }

如果含受控源，可以把受控源当作独立电源和前面的原则相同来列，然后还要补充附加方程用未知量表示控制变量。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231434540.png){: loading=lazy width=1128 height=678 }

1）支路电流法是以支路电流为变量，对n-1个独立节点列KCL方程（可得n-1个独立方程），对b-n+1个独立回路列KVL方程（可得b-n+1个独立方程），共得b个线性方程，然后求解此方程组，从而得到b个支路电流变量的求解方法。

2）如果电路中含有电流源，则先选树（尽量将电流源支路选为连支），对不含电流源的基本回路，列写KVL方程。

3）如果存在受控源，先将受控源当作独立电源，然后列写附加方程，建立受控源的控制变量与支路电流之间的关系

坏处：如果支路太多，其实没有必要把所有的都解出来。支路电流法就是全解出来的，比较麻烦，相对简单一点的电路（比如就三个网孔），可以用，不过呢往往也没有回路电流法和节点电压法方便。

#### 回路电流法

相较于支路电流法，回路电流法只把连支电流当作未知量。

首先你要在电路图里选择一个树，保证这个树的树支不包含任何电流源。

然后呢对于所有单连支回路，各自设一个回路电流（包括方向和大小）。

这些回路电流叠加起来，确定了这些回路经过的支路的电流。

本质上就是公式套公式

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509261525762.png){: loading=lazy width=1139 height=685 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509261525991.png){: loading=lazy width=1150 height=719 }

带进去就是这样子。主回路电流×自电阻的原因是KVL就是这样的，而相邻回路电流×互电阻的原因是你这个回路里面有些实际的电流是要用多个连支电流表达的，把叠加的分开，就产生了所谓的“相邻回路电流×互电阻”，第三项和KVL完全一样。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509231513673.png){: loading=lazy width=1107 height=706 }

#### 网孔电流法

网孔电流法和回路电流法的不同在于这次是选择网孔作为基本回路，然后这些网孔各有各的电流，然后叠加决定流经的各支路的电流。

网孔电流本质上是外围支路电路

然后对于这些网孔都列KVL（列的时候KVL选同一个方向）

然后把用网孔电流表达式代入KVL，每一个KVL会呈现出几个部分：主网孔电流×自电阻，相邻网孔电流×互电阻，主网孔电压的代数和。（由于列KVL的时候选的同为逆时针或顺时针，因此相邻网孔电流一定和主网孔电流是反向的，所以这样就可以无脑写负）

所谓主网孔就是你之前写KVL的时候选的那个网孔，有几个网孔就会出现几次选择的主网孔。

如果有受控源，还需要补充附加方程，把控制变量用网孔电流和已知量（比如电阻）来表示

网孔电流法的未知量个数通常是网孔数量，因为认为网孔电流是未知量，但是如果需要经过电流源来列KVL，会引入新的未知量，这个时候就需要加一个补充方程。

应该这么说，如果多个网孔经过同一个电流源，那么你就需要多设一个电流源两端的U并且加一个这些网孔电流叠加出来得到这个电流源的电流。但是如果没有多个网孔经过同一个电流源，那么经过电流源的那个网孔的KVL就不用写了，就直接写那个电流源等于网孔电流

到了比较熟的时候，就直接把已知的电流作为网孔电流了，没必要再多设一个Im几

综合来说，（还要补一步就是如果电路图没画全需要先补全）先分析要求的物理量的求解思路，然后用等效简化电路，然后考虑用回路或支路电路法来求，其中要熟练掌握的是电压源和电流源相关的等效。要注意的就是变换的时候不能把受控源的控制量给变没。

回路电流法和网孔电流法本质上是KVL

对于非平面电路，不能用网孔电流法，因为网孔是在平面定义的。有那种绕过去的电线的就算是非平面了

#### 节点电压法

节点电压法本质上是KCL，公式套公式

节点电压法需要在电路中选择一个参考节点，其余节点相对此参考点的电压就是节点电压，节点电压就是节点电压法的未知量。

对参考节点之外的独立节点列KCL

通过n-1个节点电压，可以表示出所有I，就用欧姆定律来表示就可以了

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509261020265.png){: loading=lazy width=1129 height=738 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509261024933.png){: loading=lazy width=1121 height=750 }

第一个式子是以①为主节点

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509261027470.png){: loading=lazy width=1156 height=778 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509261027049.png){: loading=lazy width=1161 height=811 }

当整个电路只有两个节点，就不会出现左边第二项，因为没有互电导了，那么就可以一个式子全部写出来。遇到这种情况优先用节点电压法

只要一个电阻与电流源串联，一定不会出现在节点电压法的表达式里，因为节点电压法本质上是KCL，只看I

如果含受控源，当作独立源列方程，然后补充用节点电压表示控制变量的附加方程

对于有纯电压源的支路然后节点又少的电路来说，用节点电压法很方便。但是如果有超过一个电压源，要分情况考虑，如果电压源的支路是接首尾相连的，那么用节点电压法也很好，因为几个节点电压直接知道了。但是如果有些电压源是孤立的，列KCL的时候会出现问题，因为没办法纯用电压来表示电流了，应对方法就是把这个电压源等效成电流源，这样就好列了。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509261124246.png){: loading=lazy width=1136 height=728 }

本质上就是把它的电流给设出来了然后补充了电压的条件

回路电流法、网孔电流法和节点电压法的本质都是减少了变量的个数，用更少的变量来代入方程。而如何实现更少的变量，本质上还是依靠了KVL/KCL，就是和他们最后要代的那个方程不同类型的一组方程，比如回路电流法最后是要用KVL，那么就用了KCL来减少变量个数，节点电压法最后要用KCL，就先用KVL来减少变量个数，所以我说他们本质都是公式套公式，就是支路电流法的变形。

### 电路定理

#### 叠加定理

如果电路中有若干独立源，则支路（线性电阻）电流或电压等于各个==独立源==单独作用产生的电流电压的代数和。所谓单独作用，就是使得其余独立电压源和独立电流源置零。对于电压源来说，置零相当于U=0，即相当于短路；对于电流源来说，置零相当于I=0，相当于开路。对于受控源，不置零，相当于整个电路此时只剩下一个独立源和若干受控源，那接下来还是和之前一样的分析，相当于减少了独立源的个数。

在用的时候，可以单个单个研究也可以一组地研究，怎么好分析怎么来

叠加定理只适用于==线性电路==求==电压和电流==，功率不能叠加，必须把电流或电压求出来（这一步电路和电压可以用叠加定理），然后用功率的公式。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281402339.png){: loading=lazy width=1162 height=760 }

##### 线性定理

如果线性电路中所有独立源都变成原来k倍，则所有支路的电压电流都变成原来的k倍

当电路仅含一个独立源，那么各支路的电流电压就都正比于该源的大小。

那用叠加定理一个一个源地分析的时候，那你就可以对于每一个源单独用线性定理了，综合起来就是这样的表达式

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281403046.png){: loading=lazy width=444 height=243 }

解多种情况（具体数值）的适合用叠加定理

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281403807.png){: loading=lazy width=1141 height=692 }

对于不变的部分，当成一个量就可以了。讲起来比较复杂但是列式的时候非常简单，就把独立源的都写进去就行。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281405981.png){: loading=lazy width=1117 height=575 }

反正遇到这种黑盒子的未知内部结构的，一般就是要用线性叠加定理了，然后往往还要和替代定理结合起来用。

#### 替代定理

如果一条支路的电流或电压确定，就可以用一个等于原来数值的电流源或电压源替代，对于其他部分的来说没有影响。使用前提是不能破坏电路的唯一性。

替代定理对线性非线性无源有源都适用。

对于简单电路，替代定理容易破坏唯一性，比如出现电压源的并联会出现无穷多解，因此不允许出现电压源并联和电流源串联的情况。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281431161.png){: loading=lazy width=1072 height=452 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281433262.png){: loading=lazy width=967 height=363 }

已知比例的适合用替代定理。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281438384.png){: loading=lazy width=1100 height=755 }

这里是以1，左下0.5，右上0.5为树列了以1，0.5，0.5，0.5为主回路的回路电流方程。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281444592.png){: loading=lazy width=1026 height=453 }

Uab是Rx两端的电压，用广义KVL列了，要求Rx就要求它两段的电压比电流。感觉这道题并没能体现替代定理的作用，你就直接列回路电流方程也是能解出来的，感觉不太恰当。替代定理还是和叠加定理合起来用才比较有用。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281445715.png){: loading=lazy width=1101 height=390 }

先把有源一端口和RL都用电流源等效。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510031941854.png){: loading=lazy width=1096 height=599 }

然后根据叠加原理，分别分析单个独立源作用，别的独立源置零的时候RL两端的电压，加起来就是最终的电压。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281445450.png){: loading=lazy width=598 height=620 }

还有一类很常见的多端口黑盒子给你几种情况的电压电流，要你求另一种情况的题目，可以把变化的电阻用独立源替代（可以是电压源也可以是电流源），然后用叠加定理求解

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281451657.png){: loading=lazy width=819 height=434 }

I2=g1US+g2U1，用两个方程解出g1和g2，然后就直接求U1了

#### 戴维宁定理

大多数==线性==有源一端口网络可以等效变换成一个电阻和一个电压源串联

---

举个例外的例子

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301439676.png){: loading=lazy width=800 height=469 }

对左边网孔列KVL

I1(R1+R2)+(I1+βI1)R3=US，已知所有量则可以求出I1。

要求戴维宁等效的等效电压，需要求开路电压。此时可以获得R3两端的电压，但是无法获得受控源βI1两端的电压，因为电流源两端的电压只能用KVL求，这里求不出来。

如果想求短路电流，由于和受控源串联，所以电流等于βI1

只能获得短路电流，无法获得开路电压，开路短路法无法得到等效电压和电阻，尝试用加压求流法。

把US置零，放个电压源到R4那里，此时左边网孔的KVL右边就是0了，那么就有I1=0（这里不考虑β=-(R1+R2+R3)/R3的特殊情况，认为β是任给的），那么加压求流的那个电流由于是βI1还是0，那求出来的等效电阻是无穷大。

一个开路电压求不出，可以得到短路电流，然后等效电阻（独立源置零）为无穷大的东西，只有理想电流源的端口特性是符合的，因此R4以左的电路等效为理想电流源，由于理想电流源无法转换成电压源和电阻的串联，所以也就无法用戴维宁等效。因此戴维宁等效不适用于任意线性有源一端口网络。

不难发现，这里出问题的地方都在于那个受控源，就是受它影响电压求不出，电流变成0，所以受控源经常带来例外。

---

电压源的电压是这个一端口网络的开路电压，且正极和开路端口高电位点对应。电阻是令该有源一端口网络内所有独立源均为零时所构成的无源一端口网络的等效电阻。

注意如果有受控源要保留。

求解等效电压和等效电阻的方法

##### 开路短路法

先开路求出电压，然后短路得到短路电流，开路电压/短路电流等于等效电阻。这个过程中内部的电压源电流源都要保留分析，和下面的求戴维宁等效电阻的方法要区分开。

##### 加压求流法和加流求压法

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281518746.png){: loading=lazy width=1082 height=642 }

等效的电压就开路得到了。然后这种方法要先把内部的独立源置零

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281523679.png){: loading=lazy width=1125 height=691 }

用了节点电压法Uc

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281523254.png){: loading=lazy width=1033 height=669 }

其实除了开路电路法和加压求流加流求压法，如果把要等效的部分和一个电阻串联，然后得到这个电阻的两个阻值时的电压和电流，那么也可以列两个方程求出Ud和Rd，这就是由伏安特性得到的。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281530925.png){: loading=lazy width=1123 height=672 }

把上面那条当作自然等位点断掉了，这样就不是三端钮而是二端钮了。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510032040748.png){: loading=lazy width=844 height=555 }

首先分析左边那块的戴维宁等效电压和等效电阻，没有考虑右边的东西，得到Ub和Rb

然后对于对于左边的网孔列KVL，IE和Ube都是已知的，那么就可以解出IE了

有受控源的无源一端口网络，不能用电阻串并联规律来搞，只能用短路或者加压求流加流求压法求等效电阻。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281538960.png){: loading=lazy width=1152 height=670 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281538445.png){: loading=lazy width=1101 height=661 }

含有受控源的有源一端口，尽量把控制量放在同一侧，求等效的时候控制量在另一边会比较麻烦，需要你改变受控量，重新表示受控量。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281544619.png){: loading=lazy width=1093 height=782 }

左边将ab开路，第一个式子是对左边网孔列KVL，I是左边网孔的电流，2Uab是因为Uab=1.5U1，那么3U1就是2Uab

右边将ab短接Id的表达式是这样的，由于Uab=0，所以左边那个受控源就没有了，那么干路电流就是12V电压源受2//3+1的电阻影响，然后呢要求ab电流就求2Ω的分流就行。

这里演示的是硬要分开两侧来等效该怎么搞，更加合理的是把U1也归到左边的电路里，也就是2Ω单独作为一端。

如果给了一端口网络的伏安特性曲线，如果是直线，直接就能进行戴维宁等效，有些时候还会出现Us和R为负的情况

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510101015461.png){: loading=lazy width=558 height=521 }

不过前提是在U, I是非关联参考方向的时候，如果改了方向，那么结论就不一样。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509281546885.png){: loading=lazy width=1113 height=736 }

供电网络确定的时候，可以等效为电压源和电阻串联，那么如果要问负载多少的时候功率最大，就是当负载和电阻一样的时候就是最大的，这个是之前的结论。

当负载参数固定，它的电流或电压最大的时候，它的功率最大

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301340224.png){: loading=lazy width=1126 height=758 }

首先把K以右那部分的给等效，再把除了RL以外的部分都等效，根据最大功率得到等效电阻。然后再根据这个第二层等效的关系，求出N的等效，最后就分析只剩下N和RL的情况了。

总之凡是这种给出了最大功率的题目，就把最大功率的那个东西以外的东西进行戴维宁等效，那么等效电阻就是那个东西的电阻。

#### 诺顿定理

就是可以把线性有源一端口网络等效为电流源和电阻的并联，电流源等于短路电流，电阻是把有源一端口的所有独立源都置零的时候的等效电阻，这个电阻和戴维宁是一样的。

等效电阻的计算方法，如果要等效的部分全部已知，可以直接用无源一端口网络的等效变化的分析方法来做。如果不知道，就也可以用加压求流法或加流求压法，或者开路短路法。

含受控源的时候，等效电阻用开路电压/短路电流来求。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301355100.png){: loading=lazy width=1068 height=745 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301356030.png){: loading=lazy width=859 height=684 }

问到最小功率的时候，就认为电压或电流为0

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301407139.png){: loading=lazy width=787 height=432 }

第一第二问简单，第三问要用到替代定理和线性叠加，首先把R替换为电压源，然后呢认为由U和Is确定U2，用两个方程求出当U2=0时的U，然后再回到戴维宁等效的部分然后再求出R

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301420601.png){: loading=lazy width=1221 height=358 }

法一：

认为R所在支路的电阻由R和一个ΔR构成，已知ΔR=0和10的时候的情况，求ΔR=-10的时候的情况，然后用电压源替代ΔR

I1=g1(ΔR I1)+IA（IA表示线性有源网络的固定的贡献）

由已知条件可以得到g1=-1/30，IA=2，然后由此可以得到当ΔR=-10，I1=3A

对于I2，类似地列I2=g2(ΔR I1)+IA

法二：

可以把R或ΔR以外的部分用戴维宁等效，然后用两个方程求出Ud和Rd，之后求I1也很容易了

对于I2，还可以换一种方法来做，此时不用电压源来替代R，而是用电流源来替代R部分。

I2=βI1+IA

然后也是两个方程求出来就行。

我在自己探索的时候遇到了问题，因为我总是把R当成一个整体，而没有分成R和ΔR，这就导致我如果要列线性叠加以及戴维宁等效的时候会遇到困难，会遇到多一个变量的情况，这就不好了。因此收获的启示是，只对于变化的那部分来做替换，至于已经不变的部分，就不要管它了。

![c02cd37eb6706e7cd49bc3b14cf0f7e.jpg](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301433893.jpg){: loading=lazy width=1920 height=1080 }

可以看到对于戴维宁等效那部分，其实做一下倒数的变换，然后把R和Rd当成整体来处理，还是可以解决I1的，但是如果要处理I2的时候，g还会和10单独乘，然后还有一个gR，这就搞出来三个东西，没法解了

#### 特勒根定理*

特勒根定理电路期末考不考

特勒根定理和之前的不同点在于特勒根是对于一整个电路来说的，之前都是研究部分电路的特性

适用于集总参数模型，因为完全用的KVL，KCL

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510021933478.png){: loading=lazy width=1204 height=252 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510021933936.png){: loading=lazy width=1215 height=391 }

注意所有的都要选为关联参考方向，这就意味着对于有源的支路，和我们平时用的就不一样，需要转变为关联的。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301448987.png){: loading=lazy width=1127 height=700 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301452017.png){: loading=lazy width=1106 height=669 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301455785.png){: loading=lazy width=834 height=476 }

用特勒根定理的时候，开路和短路都可以视为支路。同一个电路的两种工作状态，要想到特勒根定理

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301510687.png){: loading=lazy width=1035 height=426 }

这题没法全用戴维宁等效，因为开路的话，对于Ud和Rd是无法提供第二条方程的

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301513130.png){: loading=lazy width=1086 height=800 }

这里乘的是-2是因为这里选参考方向的时候，都是非关联的，但是列特勒根的时候要换成关联的，所以也就得要加负号了

另外这里对于N的处理，也就是把里面ΣUI当成相等的两式消掉，正是后面互易定理的推导，所以其实直接用互易定理就行

用特勒根定理的好处是，得到了U2-hat就相当于得到了开路电压，也就是戴维宁等效电压，然后之后就再代回第一个条件的情况就能解出等效电阻。

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202509301523724.png){: loading=lazy width=807 height=626 }

还有一道题

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510101028748.png){: loading=lazy width=794 height=264 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510101028418.png){: loading=lazy width=732 height=482 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510101031199.png){: loading=lazy width=841 height=567 }

##### 互易定理

互易定理适用于线性无源（无独立源也无受控源）二端口网络的电压电流关系

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510021942318.png){: loading=lazy width=765 height=202 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510021942972.png){: loading=lazy width=422 height=75 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510051437095.png){: loading=lazy width=1231 height=142 }

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510051437849.png){: loading=lazy width=906 height=300 }

这题看起来很抽象，但其实就是一个特勒根定理的事情，虽然看起来a的支路少一个，但是开路也算支路，所以直接列就行。在列的时候，电流因为有两条路，所以记得加起来，而电压是共用同一个的

![image.png](https://skyeyesandox-1374084537.cos.ap-shanghai.myqcloud.com/202510051439181.png){: loading=lazy width=751 height=352 }

之后就直接用U2-hat ×IRL表示出功率，是一个二次函数，直接求极值。

本页总阅读量<span id="vercount_value_page_pv"></span>次